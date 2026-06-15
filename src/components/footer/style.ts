import styled from "styled-components";

export const Container = styled.div`
    background-color: ${props=>props.theme["slate-950"]};
    display: flex;
    align-items: center;
    padding: 1rem;
    justify-content: space-around;
    border-top-right-radius:5rem;
    border-top-left-radius: 5rem;
    @media screen and (max-width:780px){
        display: grid;
        grid-template-columns: 1fr 1fr;
        justify-content: center;
        align-items: center;
        gap: 1rem;
    }
    img{
        width: 100px;
    }
    span{
        display: grid;
        gap:  1rem;
        a {
            display: flex;
            align-items: center;
            gap: 5px;
            width: fit-content;
            text-decoration: none;
            border-bottom: 1px solid ${props=>props.theme["slate-700"]};
            color: ${props=>props.theme["slate-50"]};
            font-weight: 600;
        }
    }

`;