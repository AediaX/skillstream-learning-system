import  "../assets/css/home.css";


const Home = () => {
  return (
    <div>
        <h1>Welcome to the Home Page</h1>
        <a href="/auth/sign-in">
            <button>Sign In</button>
        </a>
        <a href="/auth/sign-up">
            <button>Sign Up</button>
        </a>

        </div>
        );
    }

export default Home;