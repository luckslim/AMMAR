import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
    div {
        height: 50vh;
        display: flex;
        gap: 1rem;
        align-items: stretch;
        justify-content: space-around;
        @media screen and (max-width:780px){
            display: flex;
            flex-direction: column;
            flex: 1;
        }
        span{
            box-shadow: rgba(0, 0, 0, 0.15) 0px 2px 8px;
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            height: 50vh;
            width: 100%;
            padding: 1rem;
            letter-spacing: 2px;
            line-height: 30px;
            color: ${props => props.theme["slate-500"]};
            gap: 1rem;
            @media screen and (max-width:780px){
                height: auto;
            }
            a{
                display: flex;
                justify-content: space-between;
                text-decoration: none;
                color: ${props => props.theme["slate-500"]};
                padding: 1rem;
                box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px;
            }
            nav{
                display: flex;
                align-items: center;
                justify-content: space-around;
                @media screen and (max-width:780px){
                    display: grid;
                    flex: 1;
                    gap: 1rem;
                }
                a{  
                    display: flex;
                    align-items: center;
                    text-decoration: none;
                    border: 1px solid ${props => props.theme["slate-400"]} ;
                    border-radius: 1rem;
                    padding: 5px;
                    color: ${props => props.theme["slate-500"]};
                }
            }
        }
        img{
            border-radius: 15px;
            box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em, rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em, rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
        }
    }
`;