# Backend 500 Fix - Contact Flow Analysis & Plan

## Current Flow ✅ Code Correct
```
Frontend POST → Controller(@Valid) → Service.saveContact() → JPA save → Email (optional)
Entity/Repository/DTO: All valid constructors, @NotNull message, standard JpaRepository
GlobalExceptionHandler: Catches Exception → {success:false, message:"ex.getMessage()"}
```

## Likely Root Causes (Need Logs)
1. **JavaMailSender Bean Failure** - missing mail config → autowire fails
2. **JPA Save Exception** - H2 constraint/transaction (unlikely, code looks good)
3. **@Valid DTO** - validation fails → MethodArgumentNotValidException caught by handler

## Fix Plan
```
1. ContactService: @Transactional + try-catch save + detailed logging
2. ContactController: Remove @Valid (frontend validates) + try-catch service call
3. application-dev.yml: Disable mail temporarily
4. Test: curl POST → 200 success
```

## Step 1: Temporary Mail Disable
**application-dev.yml:**
```yaml
spring:
  mail:
    host: 
    port: 
    username: ""
    password: "" 
```

## Step 2: Enhanced Service (add try-catch)
```
@Transactional
public Contact saveContact(...) {
  try {
    logger.info("Creating Contact entity...");
    Contact contact = new Contact(...);
    logger.info("Saving to DB...");
    saved = repo.save(contact);
    logger.info("DB save success ID={}", saved.getId());
  } catch (Exception e) {
    logger.error("SAVE FAILED", e);
    throw new RuntimeException("Database save failed: " + e.getMessage(), e);
  }
}
```

## Verification
```bash
curl -X POST http://localhost:8080/api/contact -H "Content-Type: application/json" -d '{"name":"Test","email":"test@test.com","message":"Test msg"}'
```

**Ready to implement + test?**

- [ ] Disable mail config
- [ ] Update ContactService with @Transactional + try-catch  
- [ ] Update ContactController with service try-catch
- [ ] Test endpoint → 200 OK

