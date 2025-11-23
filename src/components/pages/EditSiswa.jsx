import { useEffect, useState } from "react";
import axios from 'axios';
import { Modal } from "bootstrap";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSiswa() {

    const { id } = useParams();
    const [siswa, setSiswa] = useState([]) //array karena datanya 2D
    const [loading, setLoading] = useState(true) // wadah loading, guna untuk 
    // ambil data dari api, maka user butuh kejelasan, jadi ada loading ban/icon loading
    const [nama, setNama] = useState("") //kosongan string
    const [alamat, setAlamat] = useState("")
    const [tanggal_lahir, setTanggalLahir] = useState("")
    const [jurusan, setJurusan] = useState("")
    const navigate = useNavigate();  //[test 1]

    useEffect(() => {
        fetchDataById()
    }, [])

    const fetchDataById = () => {
        axios
            .get(`http://localhost:3000/api/siswa/${id}`)
            .then(response => {
                const myData = response.data;
                setNama(myData['nama_siswa'])
                setAlamat(myData['alamat'])
                setTanggalLahir(myData['tanggal_lahir'])
                setJurusan(myData['jurusan'])
            })
            .catch(error => {
                console.error("Gagal ambil data siswa:", error);
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleUpdate = (e) => {
        e.preventDefault();
        axios
            .put(`http://localhost:3000/api/siswa/${id}`,
                {
                    nama_siswa: nama,
                    alamat: alamat,
                    tanggal_lahir: tanggal_lahir,
                    jurusan: jurusan
                }
            )
            .then((response) => {
                console.log(response)
                var message = response.data.message
                if (message) {
                    alert('Data berhasil diupdate')
                    navigate("/data-siswa"); //[test 2]
                }
            })
            .catch(error => {
            })
            .finally(() => {
                setLoading(false)
            })
    }


    return (
        <>
            <div className="container">
                <div className="card mt-2 p-3">
                    <div className="card-body"></div>
                    <form onSubmit={handleUpdate}>
                        <div className="form-floating mb-2">
                            <input
                                type="text"
                                className="form-control"
                                id="floatingInputName"
                                placeholder="Nama ..."
                                value={nama}
                                onChange={(e) => setNama(e.target.value)}
                            />
                            <label htmlFor="floatingInputName">Nama Siswa</label>
                        </div>
                        <div className="form-floating mb-2">
                            <input
                                type="text"
                                className="form-control"
                                id="floatingAlamat"
                                placeholder="Alamat ..."
                                value={alamat}
                                onChange={(e) => setAlamat(e.target.value)}
                            />
                            <label htmlFor="floatingAlamat">Alamat</label>
                        </div>
                        <div className="form-floating mb-2">
                            <input
                                type="date"
                                className="form-control"
                                id="floatingTanggalLahir"
                                placeholder="Tanggal Lahir ..."
                                value={tanggal_lahir}
                                onChange={(e) => setTanggalLahir(e.target.value)}
                            />
                            <label htmlFor="floatingHarga">Tanggal Lahir</label>
                        </div>
                        <div className="form-floating mb-2">
                            <input
                                type="text"
                                className="form-control"
                                id="floatingjurusan"
                                placeholder="jurusan ..."
                                value={jurusan}
                                onChange={(e) => setJurusan(e.target.value)}
                            />
                            <label htmlFor="floatingAlamat">Jurusan</label>
                        </div>
                        <button type="submit" className="btn btn-primary col-12"
                        >Update</button>
                    </form>
                </div>
            </div>
        </>
    )
}
