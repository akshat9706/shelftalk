import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { sampleBooks } from "@/lib/constants";
import BookCard from "@/components/BookCard";

export default function Home() {
    return (
        <main className="wrapper container">
            <HeroSection />

            <div className="library-books-grid">
                {sampleBooks.map((book) => {
                    return(
                        <BookCard key={book._id} title={book.title} author={book.author} coverURL={book.coverURL} slug={book.slug}/>
                    )
                })}
            </div>

        </main>
    );
}