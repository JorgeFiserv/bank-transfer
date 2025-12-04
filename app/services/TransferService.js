angular.module("bankingApp").factory("TransferService", [
  "$q",
  "$timeout",
  "$http",
  function ($q, $timeout, $http) {
    const API_URL = "http://localhost:3000";

    return {
      getAccounts: function () {
        return $http
        .get(`${API_URL}/accounts`)
        .then((response) => response.data)
        .catch((error) => {
          return $q.reject("Failed to load accounts", error);
        });
      },

      validateTransfer: function (transferData) {
        if (!transferData.from || !transferData.to || !transferData.amount) {
          return $q(function (resolve, reject) {
            $timeout(function () {
              window.__toastComponent.show(
                "Please fill in all required fields.",
                "error"
              );
              reject({
                success: false,
                message: "Required fields not filled in.",
              });
            });
          });
        }

        if (transferData.from === transferData.to) {
          return $q(function (resolve, reject) {
            $timeout(function () {
              window.__toastComponent.show(
                "The source and destination accounts cannot be the same.",
                "error"
              );
              reject({
                success: false,
                message: "Account with the same source and destination.",
              });
            });
          });
        }

        if (transferData.amount <= 0) {
          return $q(function (resolve, reject) {
            $timeout(function () {
              window.__toastComponent.show(
                "The value must be greater than zero.",
                "error"
              );
              reject({
                success: false,
                message: "Invalid value",
              });
            });
          });
        }

        return $http.get(`${API_URL}/accounts/${transferData.from}`)
        .then((response) => {
          const account = response.data;

          if (account.balance < transferData.amount) {
            window.__toastComponent.show("Insufficient balance", "error");
            return $q.reject({
              success: false,
              message: "Insufficient balance"
            });
          }
          return {success: true, message: "Validação bem-sucedida"};
        })
        .catch(() => {
          window.__toastComponent.show("Insufficient balance", "error");
          return $q.reject({
            success: false,
            message: "Insufficient balance",
          });
        });
      },

      executeTransfer: function (transferData) {
       return this.validateTransfer(transferData)
       .then((validationResult) => {
        return $timeout(() => {
          return $http.get(`${API_URL}/accounts/${transferData.from}`)
          .then((response) => {
            const fromAccount = response.data;

            return $http.patch(
              `${API_URL}/accounts/${transferData.from}`, {
                balance: fromAccount.balance - transferData.amount,
              }
            );
          })
          .then(() =>{
            return $http
            .get(`${API_URL}/accounts/${transferData.to}`)
            .then((res) => {
              const toAccount = res.data;

              return $http.patch(
                `${API_URL}/accounts/${transferData.to}`,
                { balance: toAccount.balance + transferData.amount }
              );
            });
          })
          .then(() => {
            return $http.post(`${API_URL}/transfers`, {
              from: transferData.from,
              to: transferData.to,
              amount: transferData.amount,
              description: transferData.description,
              date: new Date().toISOString(),
              status: "completed",
            });
          })
          .then(() => {
            window.__toastComponent.show(
              "Transfer successful!",
              "success"
            );
            return {
              success: true,
              message: "Transfer successful!",
            };
          })
        }, 1000)
       })
       .catch((error) => {
          if (!error.message) {
            window.__toastComponent.show(
              "Error processing transfer",
              "error"
            )
          }
          return $q.reject(error);
       })
      },
    };
  },
]);