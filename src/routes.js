import HomePage from "./components/HomePage.vue"
import AboutUs from "./components/AboutUs.vue"
import UsersPage from "./components/UsersPage.vue"
import UserHomePage from "./components/UserHomePage.vue"
import PostPage from "./components/PostPage.vue"
import PostsPage from "./components/PostsPage.vue"

const routes = [

    { path: "/", component: HomePage, name: "home" },
    {
        path: "/about", component: AboutUs, name: "about",
    },
    { path: "/posts", component: PostsPage, name: "posts" },
    { path: "/posts/:id", component: PostPage, name: "single-post" },
    {
        path: "/users", component: UsersPage, children: [
            { path: '', component: UserHomePage, name: "user" }

        ]
    },
    { path: "*", redirect: "/" }
]

export default routes