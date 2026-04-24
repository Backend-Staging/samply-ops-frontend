import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardBody,
  Table,
  Row,
  Col,
  Input,
  Button,
  Spinner,
  Badge,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";
import { opsApi } from "../../services/opsApi";

const levelColor = (level) => {
  const l = (level || "").toLowerCase();
  if (l === "error" || l === "critical") return "danger";
  if (l === "warning") return "warning";
  if (l === "info") return "info";
  return "secondary";
};

const ErrorLogsPage = () => {
  document.title = "AI Ops — Error logs";

  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 25;
  const [draft, setDraft] = useState({ service: "", level: "" });
  const [filters, setFilters] = useState({ service: "", level: "" });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const load = useCallback(async () => {
    setErr("");
    setLoading(true);
    try {
      const { data } = await opsApi.getErrorLogs({
        page,
        service: filters.service || undefined,
        level: filters.level || undefined,
        ordering: "-created_at",
      });
      setResults(data.results || []);
      setCount(data.count ?? 0);
    } catch (e) {
      setErr(e.response?.data?.detail || e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    load();
  }, [load]);

  const onApply = (e) => {
    e.preventDefault();
    setFilters({ ...draft });
    setPage(1);
  };

  return (
    <div>
      <h4 className="mb-3">Error logs</h4>
      <p className="text-muted font-size-13">
        Severity maps to backend <code>level</code>. Resolved state is not stored on the model yet;
        filters below cover service and severity only.
      </p>

      <Card className="mb-3">
        <CardBody>
          <form onSubmit={onApply}>
            <Row className="g-2 align-items-end">
              <Col md={4}>
                <label className="form-label font-size-13">Service</label>
                <Input
                  placeholder="Service name"
                  value={draft.service}
                  onChange={(e) => setDraft((d) => ({ ...d, service: e.target.value }))}
                />
              </Col>
              <Col md={4}>
                <label className="form-label font-size-13">Severity (level)</label>
                <Input
                  type="select"
                  value={draft.level}
                  onChange={(e) => setDraft((d) => ({ ...d, level: e.target.value }))}
                >
                  <option value="">All</option>
                  <option value="DEBUG">DEBUG</option>
                  <option value="INFO">INFO</option>
                  <option value="WARNING">WARNING</option>
                  <option value="ERROR">ERROR</option>
                  <option value="CRITICAL">CRITICAL</option>
                </Input>
              </Col>
              <Col md={2}>
                <Button color="primary" className="w-100" type="submit">
                  Apply
                </Button>
              </Col>
            </Row>
          </form>
        </CardBody>
      </Card>

      {err ? <p className="text-danger">{err}</p> : null}

      <Card>
        <CardBody className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner />
            </div>
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Service</th>
                    <th>Severity</th>
                    <th>Message</th>
                    <th>Correlation</th>
                    <th>Created</th>
                    <th>Resolved</th>
                  </tr>
                </thead>
                <tbody>
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-muted text-center py-4">
                        No errors
                      </td>
                    </tr>
                  ) : (
                    results.map((row) => (
                      <tr key={row.id}>
                        <td>{row.service}</td>
                        <td>
                          <Badge color={levelColor(row.level)}>{row.level}</Badge>
                        </td>
                        <td style={{ maxWidth: 360 }}>
                          <span className="d-block text-truncate" title={row.message}>
                            {row.message}
                          </span>
                        </td>
                        <td className="font-monospace font-size-12">
                          {row.correlation_id || "—"}
                        </td>
                        <td className="font-size-12 text-nowrap">
                          {row.created_at
                            ? new Date(row.created_at).toLocaleString()
                            : "—"}
                        </td>
                        <td>
                          <Badge color="light" className="text-muted">
                            —
                          </Badge>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </CardBody>
      </Card>

      {totalPages > 1 ? (
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-muted font-size-13">
            {count} total · page {page} of {totalPages}
          </span>
          <Pagination className="mb-0">
            <PaginationItem disabled={page <= 1}>
              <PaginationLink previous onClick={() => setPage((p) => Math.max(1, p - 1))} />
            </PaginationItem>
            <PaginationItem disabled={page >= totalPages}>
              <PaginationLink next onClick={() => setPage((p) => Math.min(totalPages, p + 1))} />
            </PaginationItem>
          </Pagination>
        </div>
      ) : null}
    </div>
  );
};

export default ErrorLogsPage;
