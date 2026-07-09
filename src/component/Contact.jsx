import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
function Contact() {
    return (
        <div className="container">
            <div className="text-center mb-5">
                <h2 className="display-5 fw-semibold text-dark">Bizimlə əlaqə</h2>
                <p className="text-muted mt-3">Hər hansı bir sualınız və ya təklifiniz var? Bizimlə əlaqə saxlamaqdan çəkinməyin.</p>
            </div>
            <div className="row g-4 justify-content-center">
                <div className="col-lg-6">
                    <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=..." 
                            width="100%" 
                            height="450" 
                            style={{ border: 0 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            title="Location"
                            className='ratio ratio-1x1' 
                        ></iframe>
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className="card h-100 border-0 shadow-lg rounded-4 p-5 bg-light">
                        <h4 className="mb-4 fw-bold">Əlaqə məlumatları</h4>
                        <div className="d-flex flex-column gap-4">
                            <div className="d-flex align-items-center">
                                <div className="bg-white p-3 rounded-circle shadow-sm me-3 d-flex align-items-center justify-content-center" style={{ width: "50px", height: "50px" }}>
                                    <FontAwesomeIcon icon={faLocationDot} /> 
                                </div>
                                <div>
                                    <h6 className="mb-0 text-muted">Ünvan</h6>
                                    <p className="mb-0 fw-semibold">Mətbuat prospekti 25, Bakı</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <div className="bg-white p-3 rounded-circle shadow-sm me-3 d-flex align-items-center justify-content-center" style={{ width: "50px", height: "50px" }}>
                                    <FontAwesomeIcon icon={faPhone} /> 
                                </div>
                                <div>
                                    <h6 className="mb-0 text-muted">Telefon</h6>
                                    <p className="mb-0 fw-semibold">+ (994) 50 623 64 74</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center">
                                <div className="bg-white p-3 rounded-circle shadow-sm me-3 d-flex align-items-center justify-content-center" style={{ width: "50px", height: "50px" }}>
                                    <FontAwesomeIcon icon={faWhatsapp} />
                                </div>
                                <div>
                                    <h6 className="mb-0 text-muted">Whatsapp</h6>
                                    <p className="mb-0 fw-semibold">+ (994) 50 623 64 74</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <div className="bg-white p-3 rounded-circle shadow-sm me-3 d-flex align-items-center justify-content-center shadow-sm" style={{ width: "50px", height: "50px" }}>
                                    <FontAwesomeIcon icon={faEnvelope} /> 
                                </div>
                                <div>
                                    <h6 className="mb-0 text-muted">E-mail</h6>
                                    <p className="mb-0 fw-semibold">xedicedev@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact