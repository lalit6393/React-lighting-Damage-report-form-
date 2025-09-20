import React from 'react'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'
import Footer from '../footer/Footer'
import Index from '../form'
import { useState } from 'react'

const Home = ({ setToken }) => {

    const [openSiderbar, setOpenSideBar] = useState(true);

    return (
        <>
            {
                openSiderbar &&
                <Sidebar />
            }
            <div className='container-fluid p-0 d-flex flex-column min-vh-100 bg-light'>
                <Header setToken={setToken} setOpenSideBar={setOpenSideBar} />
                <div className='container'>
                    <div className="row text-secondary p-3 mt-2">
                        <div className="col-12">
                            <div className="page-title-box d-flex align-items-center justify-content-between">
                                <h4 className="mb-0 fs-5" style={{ lineHeight: '32px' }}>Fill Daily Lightning Damage Report</h4>

                                <div className="page-title-right">
                                    <ol className="breadcrumb m-0">
                                        <li className="breadcrumb-item"><a className='text-secondary text-decoration-none' onClick={(e) => e.preventDefault()} href="#">Daily Lightning Damage Report</a>
                                        </li>
                                        <li className="breadcrumb-item active">Add Survey</li>
                                    </ol>
                                </div>

                            </div>
                        </div>
                    </div>
                    <Index />
                </div>
                <div style={{ flex: '1 1 auto' }}></div>
                <Footer />
            </div>
        </>
    )
}

export default Home
