const SignIn = () => {
  return (
    <div>
      <h1>Sign In</h1>

<form>
  <label htmlFor="email">Email:</label>
  <input type="email" id="email" placeholder="info@aediax.com" />
  <label htmlFor="password">Password:</label>
  <input type="password" id="password" placeholder="********" />
  <button>Sign In</button>
</form>

      <a href="/auth/sign-up"> sign up</a>
      <a href="/"> Home </a>
      
    </div>
  );
};

export default SignIn;