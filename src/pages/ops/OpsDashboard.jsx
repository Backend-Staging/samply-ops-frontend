import React, { useEffect, useState, useCallback } from "react";
import { Row, Col, Card, CardBody, Spinner, Button, Badge } from "reactstrap";
import { opsApi } from "../../services/opsApi";

const StatCard = ({ title, value, subtitle }) => (
  <Card className="border shadow-none h-100">
    <CardBody>
      <p className="text-muted text-uppercase font-size-12 mb-1">{title}</p>
      <h4 className="mb-0">{value}</h4>
      {subtitle ? <p className="text-muted font-size-13 mb-0 mt-1">{subtitle}</p> : null}
    </CardBody>
  </Card>
);

const OpsDashboard = () => {
  document.title = "AI Ops Overview";

  const [overview, setOverview] = useState(null);
  const [health, setHealth] = useState(null);
  const [leadCount, setLeadCount] = useState(null);
  const [projectCount, setProjectCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    setErr("");
    setLoading(true);
    try {
      const [ov, hl, leads, projects] = await Promise.all([
        opsApi.getOverview(),
        opsApi.getHealth(),
        opsApi.getLeads({ page: 1 }),
        opsApi.getProjects({ page: 1 }),
      ]);
      setOverview(ov.data);
      setHealth(hl.data);
      setLeadCount(leads.data.count ?? 0);
      setProjectCount(projects.data.count ?? 0);
    } catch (e) {
      setErr(e.response?.data?.detail || e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading && !overview) {
    return (
      <div className="text-center py-5">
        <Spinner color="primary" />
      </div>
    );
  }

  if (err) {
    return (
      <div>
        <p className="text-danger">{err}</p>
        <Button color="primary" size="sm" onClick={load}>
          Retry
        </Button>
      </div>
    );
  }

  const dbOk = health?.database === "ok";
  const apiOk = health?.api === "ok";

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Command center</h4>
          <p className="text-muted mb-0">Live ops metrics and system health</p>
        </div>
        <Button color="primary" outline size="sm" onClick={load} disabled={loading}>
          <i className="bx bx-refresh me-1" />
          Refresh
        </Button>
      </div>

      <Row className="g-3 mb-4">
        <Col md={6} xl={3}>
          <StatCard title="Chats (24h)" value={overview?.chat_count_24h ?? "—"} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            title="Voice sessions (24h)"
            value={overview?.voice_sessions_24h ?? "—"}
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            title="Automation runs (24h)"
            value={overview?.automation_runs_24h ?? "—"}
          />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Pending reviews" value={overview?.pending_reviews ?? "—"} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Errors (24h)" value={overview?.error_count_24h ?? "—"} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Leads (total)" value={leadCount ?? "—"} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Projects (total)" value={projectCount ?? "—"} />
        </Col>
        <Col md={6} xl={3}>
          <StatCard
            title="Est. AI cost (24h)"
            value={
              overview?.estimated_cost_24h != null
                ? `$${Number(overview.estimated_cost_24h).toFixed(4)}`
                : "—"
            }
          />
        </Col>
        <Col md={6} xl={3}>
          <Card className="border shadow-none h-100">
            <CardBody>
              <p className="text-muted text-uppercase font-size-12 mb-1">
                System health
              </p>
              <h4 className="mb-2">
                <Badge color={overview?.system_health === "ok" ? "success" : "warning"}>
                  {overview?.system_health ?? "—"}
                </Badge>
              </h4>
              <p className="text-muted font-size-13 mb-1">
                DB:{" "}
                <Badge color={dbOk ? "success" : "danger"} pill>
                  {health?.database ?? "—"}
                </Badge>
              </p>
              <p className="text-muted font-size-13 mb-0">
                API:{" "}
                <Badge color={apiOk ? "success" : "danger"} pill>
                  {health?.api ?? "—"}
                </Badge>
              </p>
              <p className="text-muted font-size-12 mt-2 mb-0">
                Last event:{" "}
                {health?.last_event_ingested
                  ? new Date(health.last_event_ingested).toLocaleString()
                  : "—"}
              </p>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default OpsDashboard;
