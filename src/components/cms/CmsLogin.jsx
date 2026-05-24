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
      setError(err.message === "Invalid password" ? "Неверный пароль" : "Ошибка соединения с сервером");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cms-page cms-login-page">
      <form className="cms-login-form" onSubmit={handleSubmit}>
        <p className="cms-login-form__eyebrow">Aterra</p>
        <h1 className="cms-login-form__title">CMS</h1>
        <p className="cms-login-form__text">
          Вход защищен серверным паролем. После авторизации вы сможете менять контент и изображения сайта.
        </p>
        <label className="cms-field">
          <span className="cms-field__label">Пароль</span>
          <input
            className="cms-field__input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            autoComplete="current-password"
          />
        </label>
        {error && <p className="cms-login-form__error">{error}</p>}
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
