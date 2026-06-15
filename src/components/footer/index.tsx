import { Container } from "./style";
import AMMAR from "../../assets/AMMAR.png"
import { CalendarIcon, FileTextIcon, HandHeartIcon, HeartIcon, InfoIcon, LifebuoyIcon, PhoneIcon, UserPlusIcon, UsersIcon } from "@phosphor-icons/react";

export function Footer() {
    return (
        <>
            <Container>
                <img src={AMMAR} alt="" />
                <span>
                    <a href="/sobre">
                        <InfoIcon size={18} />
                        Sobre nós
                    </a>

                    <a href="/quem-somos">
                        <UsersIcon size={18} />
                        Quem somos
                    </a>

                    <a href="/transparencia">
                        <FileTextIcon size={18} />
                        Transparência
                    </a>
                </span>

                <span>
                    <a href="/acolhimento">
                        <HeartIcon size={18} />
                        Acolhimento às mães
                    </a>

                    <a href="/projetos">
                        <CalendarIcon size={18} />
                        Projetos e atividades
                    </a>

                    <a href="/orientacoes">
                        <LifebuoyIcon size={18} />
                        Orientações e apoio
                    </a>
                </span>

                <span>
                    <a href="/contato">
                        <PhoneIcon size={18} />
                        Contato
                    </a>

                    <a href="/doacoes">
                        <HandHeartIcon size={18} />
                        Como ajudar
                    </a>

                    <a href="/voluntariado">
                        <UserPlusIcon size={18} />
                        Seja voluntário(a)
                    </a>
                </span>

            </Container>
        </>
    )
}