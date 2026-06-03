import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";

function Home() {
    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="max-w-xl mx-auto mt-8 space-y-6 px-2">
                <PostCard 
                    user="Nostalgiaforever19" 
                    content="Hello there! How are you doing you." 
                    avatar="https://picsum.photos/200/300"
                />

                <PostCard 
                    user="alabama07" 
                    content="Just logged onto this app to say one word - Hello !!!" 
                    avatar="https://picsum.photos/200"
                />
            </div>

        </div>
    );
}

export default Home;