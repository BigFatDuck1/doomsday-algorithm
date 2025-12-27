import { Link } from "react-router";
import { Outlet } from "react-router";


const Home = () => {
    return (
        <div>
            <h2>Homepage</h2>
            <Link to="/">Go back</Link>
            <div>
                <Outlet />
            </div>
        </div>
    )
}
export default Home;