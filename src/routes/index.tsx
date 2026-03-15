import React from "react";
import DetailNews from "pages/Detail";
import ListNews from "pages/List";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Wrapper from "pages/Wrapper";

const RouteApp = () => {
  return (
    <Wrapper>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListNews />} />
        <Route path="/detail" element={<DetailNews />} />
      </Routes>
    </BrowserRouter>
    </Wrapper>
  );
}

export default RouteApp;