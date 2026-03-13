import React, { useContext } from "react";
import { RoleContext } from "./RoleContext";

function Profile() {
  const { role } = useContext(RoleContext);

  return <h3>User Role: {role}</h3>;
}

export default Profile;