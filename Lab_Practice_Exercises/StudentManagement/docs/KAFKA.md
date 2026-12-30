# Kafka Integration (Design)

- Producer: StudentService publishes `student-registered` event to topic `student-events`
- Consumer: `StudentEventConsumer` listens on `student-events`
- Config: `spring.kafka.bootstrap-servers=localhost:9092` (enabled when broker is running)
- Note: Kafka broker is optional for local demo; code & config are prepared for integration.
