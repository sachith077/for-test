import http from "k6/http";
import { check, sleep } from "k6";

export let options = {
  stages: [
    { duration: "1m", target: 20 },
    { duration: "1m", target: 40 },
    { duration: "1m", target: 60 },
    { duration: "1m", target: 80 }, // heavy load
    { duration: "1m", target: 0 },
  ],
};

export default function () {
  const res = http.get("https://www.ehelepolawalawwa.lk/");

  check(res, {
    "status is 200 or 500": (r) => r.status === 200 || r.status === 500,
  });

  sleep(1);
}
