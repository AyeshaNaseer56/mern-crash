import { Box } from "@chakra-ui/react";
import { vh } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import Navbar from "./component/Navbar";

export default function App() {
  return (
    <>
      <Box minH={"100vh"}>  {/* box work as div imported from chakra */}
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </Box>
    </>
  );
}
