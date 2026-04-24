import React, { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import {
  Row,
  Col,
  Container,
  Card,
  CardBody,
  Label,
  Input,
  Button,
  Alert,
  Form,
} from "reactstrap";
import { opsApi, hasOpsToken } from "../../services/opsApi";
import logo from "../../assets/images/logo-dark.png";
import logolight from "../../assets/images/logo-light.png";

const OpsLogin = () => {
  document.title = "AI Ops Login";

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (hasOpsToken()) {
    return <Navigate to="/ops" replace />;
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await opsApi.login(username, password);
      navigate("/ops", { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.non_field_errors?.[0] ||
        err.message ||
        "Login failed";
      setError(typeof msg === "string" ? msg : "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-pages my-5 pt-sm-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="text-center mb-4">
              <span className="auth-logo d-inline-block">
                <img src={logo} alt="" height="28" className="auth-logo-dark" />
                <img src={logolight} alt="" height="28" className="auth-logo-light" />
              </span>
              <h4 className="mt-3 mb-1">AI Operations</h4>
              <p className="text-muted mb-0">Staff sign-in (JWT)</p>
            </div>
            <Card>
              <CardBody className="p-4">
                {error ? <Alert color="danger">{error}</Alert> : null}
                <Form onSubmit={onSubmit}>
                  <div className="mb-3">
                    <Label className="form-label">Username</Label>
                    <Input
                      name="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      autoComplete="username"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <Label className="form-label">Password</Label>
                    <Input
                      type="password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                  </div>
                  <div className="d-grid">
                    <Button color="primary" type="submit" disabled={loading}>
                      {loading ? "Signing in…" : "Sign in"}
                    </Button>
                  </div>
                </Form>
                <p className="text-muted text-center mt-3 mb-0 font-size-13">
                  <Link to="/login">Main template login</Link>
                </p>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default OpsLogin;
