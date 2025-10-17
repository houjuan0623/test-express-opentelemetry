/*app.js*/
const express = require('express');
const pino = require('pino')
const { trace, context } = require('@opentelemetry/api');

const transport = pino.transport({
  target: 'pino-opentelemetry-transport'
})

// const logger = pino(transport)

const logger = pino({
  // mixin 是 pino 的一个强大功能，它允许你在每条日志写入前，
  // 动态地向日志对象中添加字段。
  mixin() {
    const span = trace.getSpan(context.active());
    if (!span) {
      return {};
    }
    const { traceId, spanId, traceFlags } = span.spanContext();


    console.log('2222222222222222222222222222')
    console.log(span.spanContext())
    return {
      trace_id: traceId,
      span_id: spanId,
      trace_flags: traceFlags,
    };
  },
}, transport);

const PORT = parseInt(process.env.PORT || '8080');
const app = express();

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

app.get('/rolldice', (req, res) => {
  // const span = trace.getSpan(context.active());
  console.log('3333333333333333333333333333333')
    console.log(span.spanContext())
  logger.error({ msg: '你好你好你好你好你好你好你好你好你好你好你好你好你好你好你好你好' })
  res.send(getRandomNumber(1, 6).toString());
});

app.listen(PORT, () => {
  console.log(`Listening for requests on http://localhost:${PORT}`);
});
