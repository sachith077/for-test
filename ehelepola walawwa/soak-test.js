import http from "k6/http";
import { check, sleep } from "k6";

export let options = {
  vus: 10,            // constant users
  duration: "30m",    // long duration
};

export default function () {
  const res = http.get("https://www.ehelepolawalawwa.lk/");

  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  sleep(2);
}
