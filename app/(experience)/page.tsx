import type { Metadata } from "next"
import HomeLoader from "../HomeLoader"

export const metadata: Metadata = {
    alternates: {
        canonical: "/",
    },
}

export default function Home() {
    return <HomeLoader />
}
