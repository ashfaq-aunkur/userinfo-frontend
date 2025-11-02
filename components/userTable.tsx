import { User } from "@/lib/types";

export default function UsersTable({ users }: { users: User[] }) {

    return (
        <div className="table-responsive">
            <table className="table table-bordered table-striped mt-4">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>NID</th>
                        <th>Phone Number</th>
                        <th>Avatar</th>
                    </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.age}</td>
                    <td>{user.nid}</td>
                    <td>{user.phone_number}</td>
                    <td>
                        {user.avatar ? (
                        <img
                            src={`http://localhost:3000/${user.avatar}`}
                            alt={user.name}
                            style={{
                            width: "50px",
                            height: "50px",
                            objectFit: "cover",
                            borderRadius: "50%",
                            }}
                        />
                        ) : (
                        "No Avatar"
                        )}
                    </td>
                    </tr>
                    ))}
                    </tbody>   
            </table>
        </div>
    );
}