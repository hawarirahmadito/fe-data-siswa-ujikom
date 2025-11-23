import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import Navbar from "./components/Navbar"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import DataSiswa from "./components/pages/DataSiswa";
import EditSiswa from "./components/pages/EditSiswa";

export default function App() {

  return (
    <React.StrictMode> {/* untuk emmastikan file didalamnya tersedia*/}
      <BrowserRouter>
        <div>
          {/* Navbar memberikan detail url*/}
          <Navbar />
          {/* Menangkap URL dan menyesuaikan
        ke halaman di body*/}
          <Routes>
            <Route path="/" element={<Navigate to="/data-siswa" replace />} />
            <Route path="/data-siswa" element={<DataSiswa />} /> {/*jika diatas data-siswa, maka elementnya DataSiswa*/}
            <Route path="/edit-siswa/:id" element={<EditSiswa />} />
          </Routes>
        </div>
      </BrowserRouter>
    </React.StrictMode>
  )
}