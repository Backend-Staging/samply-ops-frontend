import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardHeader,
  Label,
  Input,
  Button,
  Alert,
  Spinner,
  Badge,
} from "reactstrap";
import { sendChatMessage, getAiGatewayBase } from "../../services/aiGatewayApi";

const AiPlaygroundPage = () => {
  document.title = "AI Ops — Playground";

  const [userId, setUserId] = useState("test-user");
  const [conversationId, setConversationId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleSend = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = await sendChatMessage({
        user_id: userId.trim(),
        message: message.trim(),
        conversation_id: conversationId.trim() || undefined,
      });
      setResult(data);
    } catch (err) {
      const data = err.response?.data;
      let msg =
        data?.message ||
        (typeof data === "string" ? data : null) ||
        err.message ||
        "Request failed";
      const detail = data?.detail;
      if (Array.isArray(detail)) {
        msg = detail.map((x) => x.msg || JSON.stringify(x)).join("; ");
      } else if (detail != null && typeof detail !== "object") {
        msg = String(detail);
      } else if (detail && typeof detail === "object") {
        msg = JSON.stringify(detail);
      }
      setError(typeof msg === "string" ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h4 className="mb-1">AI Playground</h4>
      <p className="text-muted font-size-13 mb-3">
        Send test messages to the AI Gateway (
        <code className="font-size-12">{getAiGatewayBase()}</code>
        ).
      </p>

      <Row>
        <Col lg={6}>
          <Card className="mb-3">
            <CardHeader className="bg-transparent border-bottom py-3">
              <h5 className="mb-0 font-size-15">Request</h5>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSend}>
                <div className="mb-3">
                  <Label className="form-label">User ID</Label>
                  <Input
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="test-user"
                    required
                  />
                </div>
                <div className="mb-3">
                  <Label className="form-label">Conversation ID (optional)</Label>
                  <Input
                    value={conversationId}
                    onChange={(e) => setConversationId(e.target.value)}
                    placeholder="thread-abc"
                  />
                </div>
                <div className="mb-3">
                  <Label className="form-label">Message</Label>
                  <Input
                    type="textarea"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hello, I need help…"
                    required
                  />
                </div>
                <Button color="primary" type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner size="sm" className="me-2" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <i className="bx bx-send me-1" />
                      Send to AI Gateway
                    </>
                  )}
                </Button>
              </form>
            </CardBody>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="mb-3">
            <CardHeader className="bg-transparent border-bottom py-3">
              <h5 className="mb-0 font-size-15">Response</h5>
            </CardHeader>
            <CardBody>
              {error ? (
                <Alert color="danger" className="mb-0">
                  <strong>Error</strong>
                  <div className="mt-2 font-size-13">{error}</div>
                </Alert>
              ) : null}

              {result?.requires_escalation ? (
                <Alert color="warning" className="d-flex align-items-start gap-2">
                  <i className="bx bx-error-circle font-size-20" />
                  <div>
                    <strong>Escalation suggested</strong>
                    <div className="font-size-13 mt-1">
                      Policy flagged this message (e.g. sensitive keywords). Review or route to a human.
                    </div>
                  </div>
                </Alert>
              ) : null}

              {result ? (
                <>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <Badge color="primary" className="font-size-12">
                      {result.provider || "unknown"}
                    </Badge>
                    <Badge color="secondary" className="font-size-12">
                      {result.tokens_used ?? 0} tokens
                    </Badge>
                  </div>
                  <div
                    className="border rounded p-3 bg-body-secondary font-size-14"
                    style={{ minHeight: "12rem", whiteSpace: "pre-wrap" }}
                  >
                    {result.response}
                  </div>
                </>
              ) : !error ? (
                <p className="text-muted mb-0">Run a request to see the model output here.</p>
              ) : null}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AiPlaygroundPage;
