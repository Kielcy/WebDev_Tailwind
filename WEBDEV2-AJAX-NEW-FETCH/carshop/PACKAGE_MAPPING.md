# Package Name Mapping

This document provides a complete mapping of old package names to new package names for the Automotive Store application.

## Package Name Changes

| Old Package Name | New Package Name | Description |
|-----------------|------------------|-------------|
| `com.russellroy.carshop` | `com.automotive.store` | Root package containing main application class and core entities (Car, CarController, CarRepository, CarService) |
| `com.russellroy.carshop.config` | `com.automotive.store.config` | Configuration classes (SecurityConfig, UserDetailsService) |
| `com.russellroy.carshop.controller` | `com.automotive.store.controller` | REST and web controllers (AuthController, CarRestController) |
| `com.russellroy.carshop.exception` | `com.automotive.store.exception` | Custom exception classes and exception handlers |
| `com.russellroy.carshop.model` | `com.automotive.store.model` | Entity models (User) |
| `com.russellroy.carshop.repository` | `com.automotive.store.repository` | Data access repositories (UserRepository) |
| `com.russellroy.carshop.service` | `com.automotive.store.service` | Business logic services (UserService, CustomUserDetailsService) |

## File-by-File Mapping

### Root Package (`com.automotive.store`)
- `CarshopApplication.java` - Main Spring Boot application class
- `Car.java` - Car entity model
- `CarController.java` - Web controller for car operations
- `CarRepository.java` - JPA repository for Car entity
- `CarService.java` - Service layer for car business logic

### Config Package (`com.automotive.store.config`)
- `SecurityConfig.java` - Spring Security configuration
- `UserDetailsService.java` - User details service implementation

### Controller Package (`com.automotive.store.controller`)
- `AuthController.java` - Authentication and registration controller
- `CarRestController.java` - REST API controller for car operations

### Exception Package (`com.automotive.store.exception`)
- `CarNotFoundException.java` - Custom exception for car not found scenarios
- `GlobalExceptionHandler.java` - Global exception handler for web controllers
- `RestGlobalExceptionHandler.java` - Global exception handler for REST API
- `WebGlobalExceptionHandler.java` - Web-specific exception handler

### Model Package (`com.automotive.store.model`)
- `User.java` - User entity model implementing UserDetails

### Repository Package (`com.automotive.store.repository`)
- `UserRepository.java` - JPA repository for User entity

### Service Package (`com.automotive.store.service`)
- `UserService.java` - Service layer for user operations
- `CustomUserDetailsService.java` - Custom user details service for Spring Security

### Test Package (`com.automotive.store`)
- `CarshopApplicationTests.java` - Spring Boot application tests

## Maven Configuration

The `pom.xml` has also been updated:
- **Old groupId**: `com.russellroy`
- **New groupId**: `com.automotive`

## Naming Convention

The new package names follow these conventions:
- ✅ All lowercase
- ✅ Meaningful and descriptive
- ✅ No special characters
- ✅ Reflects the automotive/vehicle store theme
- ✅ Maintains logical hierarchy (config, controller, exception, model, repository, service)

## Import Statement Updates

All import statements have been updated throughout the codebase to reference the new package names. For example:

**Old:**
```java
import com.russellroy.carshop.Car;
import com.russellroy.carshop.exception.CarNotFoundException;
```

**New:**
```java
import com.automotive.store.Car;
import com.automotive.store.exception.CarNotFoundException;
```

## Verification

To verify all changes have been applied correctly:
1. All package declarations use `com.automotive.store.*`
2. All import statements reference the new package names
3. Files have been moved to the new directory structure
4. The project should compile without errors

