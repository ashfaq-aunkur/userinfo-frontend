"use client";

import CreateUserModal from "@/components/createUserModal";
import UsersTable from "@/components/userTable";
import { getUsers } from "@/lib/api";
import { User } from "@/lib/types";
import { useState, useEffect } from "react";

export default function UsersPage() {

    const [users, setUsers] = useState<User[]>([]);
      const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);
    const fetchUsers = async () => {
        const users = await getUsers();
        setUsers(users);
    };

    const handleUserCreated = async () => {
        setShowModal(false);
        await fetchUsers();     
    };

    return(
        <div className="container mt -5">
            <h1 className="mb-4">User Info</h1>
            <button className="btn btn-primary mb-3" onClick={() => setShowModal(true)}>
                + Create User
            </button>
            <UsersTable users={users}/>
            {showModal && (
                <CreateUserModal onClose={() => setShowModal(false)} onUserCreated={handleUserCreated}/>
            )}
        </div>
    );
}