import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Badge,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";
import { opsApi } from "../../services/opsApi";

const AutomationRunsPage = () => {
  document.title = "AI Ops — Automation";
  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 25;
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const load = useCallback(async () => {
    setErr("");
    setLoading(true);
    try {
      const { data } = await opsApi.getAutomationRuns({
        page,
        ordering: "-started_at",
      });
      setResults(data.results || []);
      setCount(data.count ?? 0);
    } catch (e) {
      setErr(e.response?.data?.detail || e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div>
      <h4 className="mb-3">Automation runs</h4>
      {err ? <p className="text-danger">{err}</p> : null}
      <Card>
        <CardBody className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner />
            </div>
          ) : (
            <div className="table-responsive">
              <Table className="mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Workflow</th>
                    <th>Run ID</th>
                    <th>Status</th>
                    <th>Started</th>
                    <th>Finished</th>
                  </tr>
                </thead>
                <tbody>
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-muted text-center py-4">
                        No runs
                      </td>
                    </tr>
                  ) : (
                    results.map((row) => (
                      <tr key={row.id}>
                        <td>{row.workflow_name}</td>
                        <td className="font-monospace font-size-12">{row.run_id}</td>
                        <td>
                          <Badge color="info">{row.status}</Badge>
                        </td>
                        <td className="font-size-12 text-nowrap">
                          {row.started_at
                            ? new Date(row.started_at).toLocaleString()
                            : "—"}
                        </td>
                        <td className="font-size-12 text-nowrap">
                          {row.finished_at
                            ? new Date(row.finished_at).toLocaleString()
                            : "—"}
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
        <div className="d-flex justify-content-between mt-3">
          <span className="text-muted font-size-13">
            {count} total · page {page}/{totalPages}
          </span>
          <Pagination className="mb-0">
            <PaginationItem disabled={page <= 1}>
              <PaginationLink previous onClick={() => setPage((p) => p - 1)} />
            </PaginationItem>
            <PaginationItem disabled={page >= totalPages}>
              <PaginationLink next onClick={() => setPage((p) => p + 1)} />
            </PaginationItem>
          </Pagination>
        </div>
      ) : null}
    </div>
  );
};

export default AutomationRunsPage;
