import { useEffect, useState } from "react";
import axios from 'axios';
import { Modal } from "bootstrap";
import { useNavigate } from "react-router-dom";

export default function DataSiswa() {
    const [siswa, setSiswa] = useState([]) //array karena datanya 2D
    const [loading, setLoading] = useState(true) // wadah loading, guna untuk 
    // ambil data dari api, maka user butuh kejelasan, jadi ada loading ban/icon loading
    const [nama, setNama] = useState("") //kosongan string
    const [alamat, setAlamat] = useState("")
    const [tanggal_lahir, setTanggalLahir] = useState("")
    const [jurusan, setJurusan] = useState("")
    const navigate = useNavigate(); //pindah page

    function formatTanggal(dateString) {
        const date = new Date(dateString);

        const options = {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        };

        return date.toLocaleDateString('id-ID', options);
    }

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = () => {
        axios
            .get('http://localhost:3000/api/siswa/')
            .then(response => {
                setSiswa(response.data)
                console.log(response.data)
            })
            .catch(error => {
                console.error("Gagal mengambil data:", error);

            })
            .finally(() => {
                setLoading(false)
            })
    };

    const handleSubmit = (e) => {
        //Mencegah aksi default dari form submit
        e.preventDefault();

        axios
            .post('http://localhost:3000/api/siswa/',
                {
                    nama_siswa: nama,
                    alamat: alamat,
                    tanggal_lahir: tanggal_lahir,
                    jurusan: jurusan
                }
            )
            .then(response => {
                setNama("");
                setAlamat("");
                setTanggalLahir("");
                setJurusan("");
                console.log(response);

                //refresh data tabel
                fetchData();

            })
            .catch(error => {
                console.error("Gagal menyimpan data:", error);
            })
            .finally(() => {

            });
        // alert('submited');
    };
    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Apakah kamu yakin akan menghapus data ini?"
        );
        if (!confirmDelete) return;
        // if (!window.confirm("Yakin ingin menghapus data ini?")) return;

        axios
            .delete(`http://localhost:3000/api/siswa/${id}`)
            .then(response => {
                console.log("Data berhasil dihapus:", response.data);
                fetchData() //refresh tabel
            })
            .catch(error => {
                console.error("Gagal menghapus data:", error);
            })

            .finally(() => {

            })
    }
    if (loading) {
        return (
            <div
                className="spinner-border text-primary"
                role="status">
                <span
                    className="visually-hidden">
                    Loading...</span>
            </div>
        )
    }
    const handleEdit = (id) => {
        navigate(`/edit-siswa/${id}`); //kirim id lewat URL
    };

    return (
        <>
            <div className="container">
                <h1 style={{ textAlign: "center" }}><b>Data Siswa</b></h1>
                <div className="card mt-2">
                    <div className="card-body">
                        <button
                            type="button"
                            className="btn btn-primary container"
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal">
                            Tambah Siswa
                        </button>
                        <hr />

                        <table className="table table table-striped-columns" >
                            <thead>
                                <tr className="table-primary">
                                    <th scope="col">No</th>
                                    <th scope="col">Nama</th>
                                    <th scope="col">Alamat</th>
                                    <th scope="col">Tanggal Lahir</th>
                                    <th scope="col">Jurusan</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {siswa.map((siswa, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{siswa.nama_siswa}</td>
                                        <td>{siswa.alamat}</td>
                                        <td>{formatTanggal(siswa.tanggal_lahir)}</td>
                                        <td>{siswa.jurusan}</td>
                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm"
                                                onClick={() => handleEdit(siswa.kode_siswa)}>
                                                Edit
                                            </button>
                                            &nbsp;
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(siswa.kode_siswa)}>
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="modal fade"
                id="exampleModal"
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true">

                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">
                                Tambah Data Siswa
                            </h1>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close">
                            </button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={handleSubmit}>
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
                                        placeholder="TanggalLahir ..."
                                        value={tanggal_lahir}
                                        onChange={(e) => setTanggalLahir(e.target.value)}
                                    />
                                    <label htmlFor="floatingTanggalLahir">Tanggal Lahir</label>
                                </div>

                                <div className="form-floating mb-2">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="floatingJurusan"
                                        placeholder="Jurusan ..."
                                        value={jurusan}
                                        onChange={(e) => setJurusan(e.target.value)}
                                    />
                                    <label htmlFor="floatingJurusan">Jurusan</label>
                                </div>
                                <button type="submit" className="btn btn-primary col-12">Simpan</button>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
