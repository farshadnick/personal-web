FROM node:22-alpine
WORKDIR /service
COPY server/package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-fund --no-audit
RUN mkdir /data && chown node:node /data && chmod 700 /data
COPY server/api.mjs server/start.mjs server/inbox.mjs ./
EXPOSE 8081
HEALTHCHECK --interval=30s --timeout=4s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8081/health || exit 1
CMD ["node", "start.mjs"]
