import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server } from "socket.io";
import { computeTicks } from "./src/lib/priceEngine";
import { getPortfolio } from "./src/services/portfolio.services";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(async () => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url ?? "/", true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    path: "/api/socket",
    cors: { origin: false },
  });

  let portfolio = await getPortfolio();

  const TICK_INTERVAL_MS = 2500;

  setInterval(() => {
    if (io.engine.clientsCount === 0) return;
    const { updated, ticks } = computeTicks(portfolio);
    portfolio = updated;
    if (ticks.length > 0) {
      io.emit("price-tick", ticks);
    }
  }, TICK_INTERVAL_MS);

  io.on("connection", (socket) => {
    socket.emit("portfolio-snapshot", portfolio);
  });

  httpServer.listen(port, hostname, () => {
    console.log(`[INFO] Server ready on http://${hostname}:${port}`);
  });
});
