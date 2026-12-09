import { BrowserRouter, Route, Routes } from "react-router-dom";
import Minecraft from "../page/Minecraft";
import SinglePlayer from "../page/SinglePlayer";
import Loading from "../page/Loading";

export default function MinecraftInicio(){

    return (
        <>
            <BrowserRouter basename="/Portfolio">
                <Routes>
                    <Route path="/" element={<Minecraft />} />
                    <Route path="/SinglePlayer" element={<SinglePlayer />} />
                    <Route path="/Loading" element={<Loading />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}