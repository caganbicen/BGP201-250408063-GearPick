import { View as V } from "react-native";

import { lists, flex, row } from "../constants/theme";
import { btn } from "../components/Controls";
import { useGear } from "../context/GearContext";

import { Page } from "../components/Page";
import { Account } from "../components/Account";
import { Avatar } from "../components/Avatar";
export function ProfileScreen() {
  const { list, choose, saved, admin, user, status, cloud, uid } = useGear();

  return (
    <Page tab={4}>
      <Avatar key={uid || "guest"} uid={uid} />
      <Account user={user} status={status} admin={admin} cloud={cloud} />
      {!!saved && (
        <V style={row}>
          {lists.map((x, i) => btn(x, () => choose(i), list === i, flex))}
        </V>
      )}
    </Page>
  );
}
