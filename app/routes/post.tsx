import { redirect, Form, useNavigate, Link, NavLink } from "react-router";
import type { Route } from "./+types/post";
//loadargs will get the url from whcih we will need postid
//loader used to fetch data from url
// export async function loader({ params }: Route.LoaderArgs) {
//   const postId = params.postId;
//   return { postId };
// }

//now we can fetch data inside here
//the data loader returns become avalible to laoderdata
//loaderargs mesn it will revice url
export async function loader({ params }: Route.LoaderArgs) {
    const postId = params.postId;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    return await res.json()
}


export async function action({ params }: Route.LoaderArgs) {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`, {
        method: "DELETE",
    });
    //takes you back to home page 
    return redirect("/");
}

//component prop tells typescript what to scpect 
export default function Post({ loaderData }: Route.ComponentProps) {
    const navigate = useNavigate(); // <-- get the navigate function here

 

    return (
        <div>


            <nav style={{ marginBottom: "20px" }}>
                <NavLink
                    to="/"
                >
                    Home
                </NavLink>
            
                <NavLink
                    to="/about"
                >
                    About
                </NavLink>
                
                <NavLink
                    to="/post/1"
                >
                    Post 1
                </NavLink>
            </nav>
            <p>Post Id: {loaderData.title}</p>
            <p>Body:{loaderData.body}</p>

            {/* //navlink is like navbar  */}
            <Link to="/about">About</Link>
            <Form method="delete">
                <button type="submit">
                    Delete
                </button>
            </Form>

            <button onClick={() => navigate("/")}>Navigate to home page</button>
        </div>
    );
}
