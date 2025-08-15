import { type RouteConfig, index, layout, route,prefix } from "@react-router/dev/routes";
import Finance from "./routes/finances";
import Dashboard from "./routes/dashboard";
import PersonalInfo from "./routes/personalinfo";
export default [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    //the post id is a prop that will take after the post /
    route("post/:postId", "routes/post.tsx"),

    //nested routes
    // route("dashboard", "routes/dashboard.tsx",[
    //     route("finances","routes/finances.tsx"),
    //     route("personalinfo","routes/personalinfo.tsx")
    // ]),

    //in layout you have acces to finace and personal info with dsahboard           
   layout("routes/dashboard.tsx", [
        route("finances","routes/finances.tsx"),
        route("personalinfo","routes/personalinfo.tsx")
    ]),



] satisfies RouteConfig;
