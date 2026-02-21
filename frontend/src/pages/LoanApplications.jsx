// src/components/LoanApplications.jsx
import React, { useEffect, useState } from "react";
import { Table, Button, Space } from "antd";
import api from "../services/api"; // ton axios instance ou fetch wrapper

const LoanApplications = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(false);

    // Récupérer les prêts depuis l'API
    useEffect(() => {
        setLoading(true);
        api.get("/loan-applications")
            .then((res) => setLoans(res.data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    // Colonnes du tableau
    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        { title: "User ID", dataIndex: "user_id", key: "user_id" },
        { title: "Amount", dataIndex: "amount", key: "amount" },
        {
            title: "Duration (months)",
            dataIndex: "duration_months",
            key: "duration_months",
        },
        { title: "Status", dataIndex: "status", key: "status" },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleApprove(record.id)}
                    >
                        Approve
                    </Button>
                    <Button danger onClick={() => handleReject(record.id)}>
                        Reject
                    </Button>
                </Space>
            ),
        },
    ];

    // Fonction pour approuver un prêt
    const handleApprove = (id) => {
        api.post(`/loan-applications/${id}/approve`)
            .then(() => {
                setLoans((prev) =>
                    prev.map((loan) =>
                        loan.id === id ? { ...loan, status: "approved" } : loan,
                    ),
                );
            })
            .catch((err) => console.error(err));
    };

    // Fonction pour rejeter un prêt
    const handleReject = (id) => {
        api.post(`/loan-applications/${id}/reject`)
            .then(() => {
                setLoans((prev) =>
                    prev.map((loan) =>
                        loan.id === id ? { ...loan, status: "rejected" } : loan,
                    ),
                );
            })
            .catch((err) => console.error(err));
    };

    return (
        <Table
            dataSource={loans}
            columns={columns}
            rowKey="id"
            loading={loading}
        />
    );
};

export default LoanApplications;
