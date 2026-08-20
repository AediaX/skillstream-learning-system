

const SignUp = () => {
  return (
    <div>
      <h1>Sign Up</h1>
<form>
  <label htmlFor="email">Email:</label>
  <input type="email" id="email" placeholder="info@aediax.com" />
  <label htmlFor="password">Password:</label>
  <input type="password" id="password" placeholder="********" />
  <button>Sign Up</button>
</form>

 <a href="/auth/sign-in"> sign in</a>
      <a href="/"> Home </a>

    </div>
  );
};

export default SignUp;