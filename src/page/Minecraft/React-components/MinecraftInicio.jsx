import { BrowserRouter, Route, Routes } from "react-router-dom";
import Minecraft from "../page/Minecraft";
import SinglePlayer from "../page/SinglePlayer";
import Loading from "../page/Loading";

export default function MinecraftInicio({ setSelectMundo, selectMundo, setSumir, setAparecer }){

    return (
        <>
            <BrowserRouter basename="/Portfolio">
                <Routes>
                    <Route path="/" element={<Minecraft />} />
                    <Route path="/SinglePlayer" element={<SinglePlayer setSelectMundo={setSelectMundo} selectMundo={selectMundo}  />} />
                    <Route path="/Loading" element={<Loading setAparecer={setAparecer} setSumir={setSumir} />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}