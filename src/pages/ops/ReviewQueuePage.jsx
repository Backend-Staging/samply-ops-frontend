import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardBody,
  Table,
  Button,
  ButtonGroup,
  Spinner,
  Badge,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";
import { opsApi } from "../../services/opsApi";

const statusColor = (s) => {
  if (s === "approved") return "success";
  if (s === "rejected") return "danger";
  return "warning";
};

const ReviewQueuePage = () => {
  document.title = "AI Ops — Review queue";

  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 25;
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [err, setErr] = useState("");

  const totalPages = Math.max(1, Math.ceil(count / pageSize));

  const load = useCallback(async () => {
    setErr("");
    setLoading(true);
    try {
      const { data } = await opsApi.getReviewQueue({
        page,
        ordering: "-priority,-created_at",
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

  const patch = async (id, status) => {
    setBusyId(id);
    setErr("");
    try {
      await opsApi.updateReviewItem(id, { status });
      await load();
    } catch (e) {
      setErr(e.response?.data?.detail || e.message || "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <h4 className="mb-3">Human review queue</h4>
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
                    <th>Type</th>
                    <th>Reference</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Assignee</th>
                    <th>Created</th>
                    <th style={{ minWidth: 280 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-muted text-center py-4">
                        Queue is empty
                      </td>
                    </tr>
                  ) : (
                    results.map((row) => (
                      <tr key={row.id}>
                        <td>{row.item_type}</td>
                        <td className="font-monospace font-size-12">{row.reference_id}</td>
                        <td>{row.priority}</td>
                        <td>
                          <Badge color={statusColor(row.status)}>{row.status}</Badge>
                        </td>
                        <td className="font-size-12">
                          {row.assigned_to_username || "—"}
                        </td>
                        <td className="font-size-12 text-nowrap">
                          {row.created_at
                            ? new Date(row.created_at).toLocaleString()
                            : "—"}
                        </td>
                        <td>
                          <ButtonGroup size="sm">
                            <Button
                              color="success"
                              outline
                              disabled={busyId === row.id}
                              onClick={() => patch(row.id, "approved")}
                            >
                              Approve
                            </Button>
                            <Button
                              color="danger"
                              outline
                              disabled={busyId === row.id}
                              onClick={() => patch(row.id, "rejected")}
                            >
                              Reject
                            </Button>
                            <Button
                              color="warning"
                              outline
                              disabled={busyId === row.id}
                              onClick={() => patch(row.id, "pending")}
                            >
                              Needs edit
                            </Button>
                            <Button
                              color="primary"
                              outline
                              disabled={busyId === row.id}
                              onClick={() => patch(row.id, "approved")}
                            >
                              Mark reviewed
                            </Button>
                          </ButtonGroup>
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
            {count} items · page {page} of {totalPages}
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

export default ReviewQueuePage;
