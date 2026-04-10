import http from "k6/http";
import { check, sleep } from "k6";

export let options = {
  stages: [
    { duration: "2m", target: 300 },   // ramp up
    { duration: "3m", target: 600 },
    { duration: "3m", target: 1000 },  // peak load
    { duration: "5m", target: 1000 },  // steady state
    { duration: "2m", target: 0 },     // ramp down
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],      // <1% errors
    http_req_duration: ["p(95)<1000"],   // 95% under 1s
  },
};

export default function () {
  const res = http.get("https://test.thekandyclub.lk/booking/room/create");

  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  sleep(1);
}

