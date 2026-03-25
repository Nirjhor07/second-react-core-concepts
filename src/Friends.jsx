import { use } from "react";

export default function Friends({ friendsData }) {
  // console.log(friendsData);
  const friends = use(friendsData);
  // console.log(friends);
  return (
    <div>
      <h3>Frinds: {friends.length} </h3>
    </div>
  );
}
