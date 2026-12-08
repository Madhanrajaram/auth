import React from "react";
import { getDetails } from "@/lib/api";

const page = async () => {
  const userDetails = await getDetails();
  return (
    <div>
      {userDetails?.map((user) => (
        <div key={user.sys.id} style={{ marginBottom: "10px" }}>
          <h2>{user.fields.name}</h2>
          <p>{user.fields.role}</p>
          <p>{user.fields.joinDate}</p>
        </div>
      ))}
    </div>
  );
};

export default page;
