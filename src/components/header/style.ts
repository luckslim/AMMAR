import styled from "styled-components";

export const ContainerGeneral = styled.div`
    @media screen and (max-width:780px){
        display: none;
    }
`;

export const Container = styled.div`
    position: absolute;
    top: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 10vh;
    background-color: #6262624a;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;

    border-bottom-left-radius: 5rem ;
    border-bottom-right-radius: 5rem;

    img {
        width: 100px;
    }

    div{
        display: flex;
        gap: 1rem;
        a{
            text-decoration: none;
            color: ${props=>props.theme["slate-100"]};
            font-weight: bold;
            display: flex;
            gap: 5px;
        }
    }
`;
export const ContainerSlider = styled.div`

`;