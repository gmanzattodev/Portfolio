import { BrowserRouter, Route, Routes } from "react-router-dom";
import Minecraft from "../page/Minecraft";

export default function MinecraftInicio(){

    return (
        <>
            <BrowserRouter basename="/Portfolio">
                <Routes>
                    <Route path="/" element={<Minecraft />} />
                </Routes>
            </BrowserRouter>
        
        </>
    )
}