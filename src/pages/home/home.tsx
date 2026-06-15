import { Body } from "../../components/body";
import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { HeaderMobile } from "../../components/header/headerMobile";

export function Home() {
    return (
        <>
            <HeaderMobile />
            <Header/>
            <Body />
            <Footer />
        </>
    )
}