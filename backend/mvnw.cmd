@echo off
setlocal

set MAVEN_PROJECTBASEDIR=%~dp0
if "%MAVEN_PROJECTBASEDIR%" == "" set MAVEN_PROJECTBASEDIR=%CD%

set MVN_EXEC=%MAVEN_PROJECTBASEDIR%\.mvn\apache-maven-3.9.6\bin\mvn.cmd

if exist "%MVN_EXEC%" (
    call "%MVN_EXEC%" %*
) else (
    echo Error: Could not find Maven at %MVN_EXEC%
    exit /b 1
)
