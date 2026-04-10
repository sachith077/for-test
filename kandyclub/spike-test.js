import http from "k6/http";
import { check, sleep } from "k6";

export let options = {
  stages: [
    { duration: "30s", target: 5 },    // normal traffic
    { duration: "10s", target: 50 },   // sudden spike
    { duration: "30s", target: 5 },    // recover
    { duration: "30s", target: 0 },
  ],
};

export default function () {
  const res = http.get("https://www.ehelepolawalawwa.lk/");

  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  sleep(1);
}
