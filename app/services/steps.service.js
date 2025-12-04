angular.module("bankingApp").factory("StepsService",  function ($rootScope) {
  var currentStep = 1;
  var totalSteps = 3;

  function broadcastStep(step) {
    if (currentStep !== step) {
      currentStep = step;
      $rootScope.$broadcast("stepChanged",  currentStep);
    }
  }

  return {
    getCurrentStep: function () {
      return currentStep;
    },

    setCurrentStep: function (step) {
      broadcastStep(step)
    },

    getTotalSteps: function () {
      return totalSteps;
    },
    updateStepFromRoute: function (path) {
      if (path === "/transfer/input") broadcastStep(1);
      else if (path === "/transfer/verify") broadcastStep(2);
      else if (path === "/transfer/result") broadcastStep(3);
    },
  };
});