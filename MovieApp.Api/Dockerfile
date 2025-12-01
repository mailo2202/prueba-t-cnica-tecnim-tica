# Etapa 1: Restaurar dependencias
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copiar archivo de proyecto y restaurar dependencias
COPY ["MovieApp.Api.csproj", "./"]
RUN dotnet restore "MovieApp.Api.csproj"

# Copiar el resto del código
COPY . .

# Construir la aplicación
WORKDIR "/src"
RUN dotnet build "MovieApp.Api.csproj" -c Release -o /app/build

# Etapa 2: Publicar
FROM build AS publish
RUN dotnet publish "MovieApp.Api.csproj" -c Release -o /app/publish

# Etapa 3: Runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
EXPOSE 5000

# Copiar archivos publicados
COPY --from=publish /app/publish .

# Crear directorio para la base de datos
RUN mkdir -p /app/data

ENTRYPOINT ["dotnet", "MovieApp.Api.dll"]

