import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardBody, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from 'reactstrap';

import user from '../../../assets/images/users/avatar-1.jpg';

const LeftSidebarProfile = () => {
    return (
        <React.Fragment>
            <Card className="h-100">
                <CardBody>
                    <div>
                        <UncontrolledDropdown className="float-end">
                            <DropdownToggle className="text-body font-size-18" tag="a">
                                <i className="mdi mdi-dots-vertical"></i>
                            </DropdownToggle>

                            <DropdownMenu className="dropdown-menu-end">
                                <DropdownItem>Edit</DropdownItem>
                                <DropdownItem>Action</DropdownItem>
                                <DropdownItem>Remove</DropdownItem>
                            </DropdownMenu>
                        </UncontrolledDropdown>
                        <div className="clearfix"></div>

                        <div className="text-center bg-pattern">
                            <img src={user} alt="" className="avatar-xl img-thumbnail rounded-circle mb-3" />
                            <h4 className="text-primary mb-2">Peter Johne</h4>
                            <h5 className="text-muted font-size-13 mb-3">UI/UX Designer</h5>
                            <div className="text-center">
                                <Link to="/email-inbox" className="btn btn-success me-2 waves-effect waves-light btn-sm"><i className="mdi mdi-email-outline me-1"></i>Send Mail</Link>{" "}
                                <Link to="/chat" className="btn btn-primary waves-effect waves-light btn-sm"><i className="mdi mdi-phone-outline me-1"></i>PhoneCall</Link>
                            </div>
                        </div>

                        <hr className="my-4" />

                        <h5 className="font-size-16 mb-3">About</h5>
                        <p className="text-muted">Hi I'm Peter,has been the industry's standard dummy text To an English person, it will seem like
                            simplified.</p>
                        <ul className="ps-3 text-muted">
                            <li>it will seem like simplified.</li>
                            <li>To achieve this, it would be necessary to have uniform pronunciation</li>
                        </ul>
                    </div>

                    <hr className="my-4" />

                    <div className="">
                        <h5 className="font-size-16 mb-3">My Skills</h5>
                        <div className="mt-3 hstack gap-2">
                            <span className="badge badge-soft-success font-size-12">Javascript</span>{" "}
                            <span className="badge badge-soft-success font-size-12">HTML</span>{" "}
                            <span className="badge badge-soft-success font-size-12">Laravel</span>{" "}
                            <span className="badge badge-soft-success font-size-12">Angular</span>{" "}
                            <span className="badge badge-soft-success font-size-12">Android</span>{" "}
                            <span className="badge badge-soft-success font-size-12">Bootstrap</span>{" "}
                        </div>
                    </div>

                    <hr className="my-4" />
                    <div className="table-responsive">
                        <h5 className="font-size-16 mb-3">Personal Information</h5>

                        <div>
                            <p className="mb-1 text-muted font-size-13">Mobile :</p>
                            <h5 className="font-size-14">012-234-5678</h5>
                        </div>
                        <div className="mt-3">
                            <p className="mb-1 text-muted font-size-13">E-mail :</p>
                            <h5 className="font-size-14">marcus@samply.com</h5>
                        </div>
                        <div className="mt-3">
                            <p className="mb-1 text-muted font-size-13">Location :</p>
                            <h5 className="font-size-14">California, United States</h5>
                        </div>

                    </div>

                </CardBody>
            </Card>
        </React.Fragment>
    );
}

export default LeftSidebarProfile;