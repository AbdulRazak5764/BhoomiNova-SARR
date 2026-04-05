from fastapi.security import OAuth2PasswordBearer

# Application-wide OAuth2 scheme defining the token URL
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")
