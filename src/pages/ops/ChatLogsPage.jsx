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

const roleBadge = (role) => {
  const map = {
    user: "secondary",
    assistant: "primary",
    system: "dark",
  };
  return <Badge color={map[role] || "light"}>{role}</Badge>;
};

const ChatLogsPage = () => {
  document.title = "AI Ops — Chat logs";

  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 25;
  const [draft, setDraft] = useState({ search: "", model: "", role: "" });
  const [filters, setFilters] = useState({ search: "", model: "", role: "" });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const load = useCallback(async () => {
    setErr("");
    setLoading(true);
    try {
      const { data } = await opsApi.getChatLogs({
        page,
        search: filters.search || undefined,
        model: filters.model || undefined,
        role: filters.role || undefined,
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
      <h4 className="mb-3">Chat logs</h4>
      <Card className="mb-3">
        <CardBody>
          <form onSubmit={onApply}>
            <Row className="g-2 align-items-end">
              <Col md={4}>
                <label className="form-label font-size-13">Search</label>
                <Input
                  placeholder="Message, thread, model…"
                  value={draft.search}
                  onChange={(e) => setDraft((d) => ({ ...d, search: e.target.value }))}
                />
              </Col>
              <Col md={3}>
                <label className="form-label font-size-13">Provider / model</label>
                <Input
                  placeholder="e.g. gpt-4"
                  value={draft.model}
                  onChange={(e) => setDraft((d) => ({ ...d, model: e.target.value }))}
                />
              </Col>
              <Col md={3}>
                <label className="form-label font-size-13">Role</label>
                <Input
                  type="select"
                  value={draft.role}
                  onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
                >
                  <option value="">All</option>
                  <option value="user">User</option>
                  <option value="assistant">Assistant (AI)</option>
                  <option value="system">System</option>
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
                    <th>Thread / session</th>
                    <th>Speaker</th>
                    <th>Message</th>
                    <th>Model</th>
                    <th>Tokens</th>
                    <th>Created</th>
                    <th>Review</th>
                  </tr>
                </thead>
                <tbody>
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-muted text-center py-4">
                        No chat logs
                      </td>
                    </tr>
                  ) : (
                    results.map((row) => (
                      <tr key={row.id}>
                        <td className="font-monospace font-size-12">{row.thread_id}</td>
                        <td>{roleBadge(row.role)}</td>
                        <td style={{ maxWidth: 320 }}>
                          <span className="d-block text-truncate" title={row.message}>
                            {row.message}
                          </span>
                        </td>
                        <td>{row.model || "—"}</td>
                        <td>{row.tokens_used ?? "—"}</td>
                        <td className="font-size-12 text-nowrap">
                          {row.created_at
                            ? new Date(row.created_at).toLocaleString()
                            : "—"}
                        </td>
                        <td>
                          <span className="text-muted font-size-12">
                            {row.metadata?.review_status || "—"}
                          </span>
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

export default ChatLogsPage;
