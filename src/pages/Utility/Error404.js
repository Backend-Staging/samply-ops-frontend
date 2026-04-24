import React from 'react';
import { Link } from 'react-router-dom';
import { Col, Container, Row } from "reactstrap"

import error404 from '../../assets/images/404-error.png';

const Profile = props => {
    document.title = "404 Error | Samply - React Admin & Dashboard Template";
    return (
        <React.Fragment>
            <div className="account-pages">
                <Container>
                    <Row>
                        <Col md={12}>
                            <div className="text-center">
                                <div>
                                    <Row className="justify-content-center">
                                        <Col sm={5}>
                                            <div>
                                                <img src={error404} alt="" className="img-fluid mx-auto d-block" />
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                                <h4 className="text-uppercase mt-4">Sorry, page not found</h4>
                                <p className="text-muted">It will be as simple as Occidental in fact, it will be Occidental</p>
                                <div className="mt-5">
                                    <Link className="btn btn-primary waves-effect waves-light" to="/dashboard"><i className="mdi mdi-home me-1"></i> Back to Dashboard</Link>
                                </div>
                            </div>

                        </Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
}

export default Profile;