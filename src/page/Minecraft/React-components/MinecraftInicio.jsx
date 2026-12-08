import { BrowserRouter, Route, Routes } from "react-router-dom";
import Minecraft from "../page/Minecraft";
import SinglePlayer from "../page/SinglePlayer";

export default function MinecraftInicio(){

    return (
        <>
            <BrowserRouter basename="/Portfolio">
                <Routes>
                    <Route path="/" element={<Minecraft />} />
                    <Route path="/SinglePlayer" element={<SinglePlayer />} />
                </Routes>
            </BrowserRouter>
        
        </>
    )
}