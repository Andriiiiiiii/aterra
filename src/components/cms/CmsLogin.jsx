import { useState } from "react";
import { apiLogin } from "../../cms/cmsApi";

export default function CmsLogin({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await apiLogin(password);
      onLogin();
    } catch (err) {
      if (err.message === "Invalid password") setError("Неверный пароль");
      else if (err.message.startsWith("Too many login attempts")) setError("Слишком много попыток. Попробуйте позже.");
      else setError("CMS недоступна. Проверьте соединение и повторите попытку.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cms-page cms-login-page">
      <form className="cms-login-form" onSubmit={handleSubmit}>
        <h1 className="cms-login-form__title">CMS</h1>
        <label className="cms-field">
          <span className="cms-field__label">Пароль</span>
          <input
            className="cms-field__input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            autoComplete="current-password"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "cms-login-error" : undefined}
          />
        </label>
        {error && <p id="cms-login-error" className="cms-login-form__error" role="alert">{error}</p>}
        <button
          className="cms-button cms-button--primary cms-login-form__submit"
          type="submit"
          disabled={loading || !password}
        >
          {loading ? "Вход..." : "Войти"}
        </button>
      </form>
    </main>
  );
}
