import { ServiceError, UserService } from "@/services/UserService";

describe("UserService", () => {
  it("registra un usuario y lo deja como sesión activa", () => {
    const user = UserService.register({
      name: "Alex Rivera",
      email: "Alex@Test.com",
      password: "secret123",
    });

    expect(user.id).toBeTruthy();
    expect(user.email).toBe("alex@test.com"); // normalizado a minúsculas
    expect(user).not.toHaveProperty("password"); // nunca expone la contraseña
    expect(UserService.getCurrentUser()?.id).toBe(user.id);
  });

  it("rechaza contraseñas de menos de 6 caracteres", () => {
    expect(() =>
      UserService.register({ name: "Ana", email: "ana@test.com", password: "123" })
    ).toThrow(ServiceError);
  });

  it("impide registrar dos veces el mismo email", () => {
    UserService.register({ name: "Uno", email: "dup@test.com", password: "secret123" });
    expect(() =>
      UserService.register({ name: "Dos", email: "dup@test.com", password: "secret123" })
    ).toThrow(/ya existe/i);
  });

  it("inicia sesión con credenciales correctas y falla con incorrectas", () => {
    UserService.register({ name: "Login", email: "login@test.com", password: "secret123" });
    UserService.logout();
    expect(UserService.getCurrentUser()).toBeNull();

    const user = UserService.login({ email: "login@test.com", password: "secret123" });
    expect(user.email).toBe("login@test.com");
    expect(UserService.getCurrentUser()?.id).toBe(user.id);

    expect(() =>
      UserService.login({ email: "login@test.com", password: "wrong" })
    ).toThrow(/incorrectos/i);
  });
});
